'use client';
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
//Soft UI components
import SoftAvatar from "@/components/SoftAvatar";
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";
import SoftBadge from "@/components/SoftBadge";
//Material-UI components
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
//icons
import SettingsIcon from "@/examples/Icons/Settings";
import SendIcon from '@mui/icons-material/Send';
import NoAccountsIcon from "@mui/icons-material/NoAccounts";
import AbcIcon from '@mui/icons-material/Abc';
//Libraries
import Lightbox from "yet-another-react-lightbox";
import { SubmitHandler, useForm } from "react-hook-form";
import mime from 'mime';
//My components
import ItemMessage from "@/components/pages/mensajes/SMS/ItemMessage";
import FieldInput from "@/components/Fields/FieldInput";
//Models
import { Message } from "@/models";
//store
import useSmsStore from "@/store/smsStore";
//Hooks
import useText from "@/tools/useText";
import Fetch from "@/tools/fetch";
import SoftAlert from "@/components/SoftAlert";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ModalContactName from "@/components/pages/mensajes/SMS/ModalContactName";

interface ChatProps {
    message: string;
}
const Chat = () => {
    const [viewerToggle, setViewerToggle] = useState<boolean>(false);
    const [openModalContactName, setOpenModalContactName] = useState<boolean>(false);
    const [imageIndex, setImageIndex] = useState<number>(0);
    const [sending, setSending] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreMessages, setHasMoreMessages] = useState(true);
    const [skip, setSkip] = useState<number>(7);
    const [scrollTop, setScrollTop] = useState<number>(0);
    const [scrollHeight, setScrollHeight] = useState<number>(0);
    const [loadMessagesButton, setLoadMessagesButton] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const messagesContainerRef = useRef<HTMLDivElement | null>(null);

    const { contact, phone, messages, imagesLoaded, addMessages, insertMessageWebhook } = useSmsStore();
    const { phoneFormat } = useText(contact?.phone)
    const { format, country } = phoneFormat();
    const { control, handleSubmit, reset, formState: { errors } } = useForm<ChatProps>({
        defaultValues: {
            message: ""
        },
    });

    let date = "";

    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
    };
    const handleCloseModalContactName = () => {
        setOpenModalContactName(false);
    }
    const handleOpenModalContactName = () => {
        setOpenModalContactName(true);
        setAnchorEl(null);
    }
    const onSubmit: SubmitHandler<ChatProps> = async (data) => {
        if (contact === null) return;
        if (phone === null) return;
        if (data.message === "") return;
        setSending(true);
        let model = {
            from: `+${phone?.dial}${phone?.phone}`,
            to: contact?.phone,
            message: data.message
        }
        let url ="";
        if (phone.origen == "Telnyx") {
            url= `/api/Telnyx/Send`;
        }else {
            url=`/api/Twilio/SMS/Send`
        }
        Fetch({ url: url, method: "POST", body: JSON.stringify(model) }).then(async (response) => {
            if (response.ok) {
                const result = await response.json();
                reset();
                insertMessageWebhook(result);
                setError(null);
            }
            else {
                const data = await response.text();
                setError(data);
            }
        }).finally(() => setSending(false));
    }
    const handleViewerToggle = (image: string) => {
        let index = attachments.findIndex(x => x === `${process.env.NEXT_PUBLIC_API_URL}/Telnyx/${image}`);
        setImageIndex(index);
        setViewerToggle(!viewerToggle);
    }
    const attachments = useMemo(() => {
        if (messages === null) return [];
        return messages.filter(x => x.attachment !== undefined && x.attachment !== null).map(message => message.attachment!.map(attachment => `${process.env.NEXT_PUBLIC_API_URL}/Telnyx/${attachment}`)).flat();
    }, [messages]);

    const typesAttachments = useMemo(() => {
        if (messages === null) return [];
        return messages.filter(x => x.attachment !== undefined && x.attachment !== null).map(message => message.attachment!.map(attachment => {
            let mimeType = mime.getType(attachment);
            if (mimeType === null) return 'image';
            if (mimeType.includes('video')) return 'video';
            else return 'image';
        })).flat();
    }, [messages]);

    const loadMessages = () => {
        setLoading(true);
        setScrollHeight(messagesContainerRef!.current!.scrollHeight);
        setScrollTop(messagesContainerRef!.current!.scrollTop);
        const url = `/api/Telnyx/Get?from=%2B${phone!.dial}${phone!.phone}&to=${contact!.phone.replace("+", "%2B")}&skip=${skip}&limit=${7}`;
        Fetch({ url: url }).then(async (data) => {
            if (data.ok) {
                setLoadMessagesButton(true);
                setSkip(currentSkip => currentSkip + 7);
                const result: Message[] = await data.json();
                if (result.length < 7) {
                    setHasMoreMessages(false);
                }
                addMessages(result);
            }
            else {
                console.log('error');
            }
        }).finally(() => setLoading(false));
    }
    const itemContent = (message: Message, index: number) => {
        let separator = null;
        if (date !== message.date) {
            date = message.date;
            separator = (
                <SoftBox display="flex" justifyContent="center" alignItems="center" my={2}>
                    <SoftTypography variant="caption">{message.date}</SoftTypography>
                </SoftBox>
            );
        }
        return (
            <Fragment key={'sms-' + index}>
                {separator}
                <ItemMessage message={message} handleViewerToggle={handleViewerToggle} />
            </Fragment>
        )
    }

    useEffect(() => {
        if (loadMessagesButton) {
            setLoadMessagesButton(false);
            messagesContainerRef!.current!.scrollTop = messagesContainerRef!.current!.scrollHeight - scrollHeight + scrollTop;
        }
        else if (messagesEndRef.current) {
            messagesEndRef!.current!.scrollIntoView({ behavior: 'smooth' });
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [imagesLoaded, messages]);

    useEffect(() => {
        setHasMoreMessages(true);
    }, [contact]);

    return (
        <Card>
            <ModalContactName openModal={openModalContactName} handleClose={handleCloseModalContactName} />
            <SoftBox p={3} display="flex" flexDirection="row" justifyContent="space-between" shadow="md" mb={1}>
                <SoftBox display="flex" flexDirection="row">
                    <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/img/flags/${country}.png`} alt="Avatar" variant="rounded" />
                    <SoftBox display="flex" flexDirection="column" ml={1}>
                        <SoftBox display="flex" flexDirection="row" alignItems="center">
                            <SoftTypography variant="h5">{contact?.name ?? format}</SoftTypography>
                            &nbsp;&nbsp;
                            <SoftTypography variant="caption" fontWeight="bold" color="secondary"> {format}</SoftTypography>
                        </SoftBox>

                        <SoftTypography variant="caption" >{contact?.date}</SoftTypography>
                    </SoftBox>
                    {
                        contact?.blackList === true && (
                            <SoftBox ml={2}>
                                <NoAccountsIcon />
                                <SoftBadge badgeContent={'Black List'} size="lg" variant="contained" color="secondary" style={{ fontSize: "15px" }} circular={true} />
                            </SoftBox>
                        )
                    }
                </SoftBox>
                <IconButton size="small" onClick={handleClick} >
                    <SettingsIcon size="20px" color="dark" />
                </IconButton>
                <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleCloseMenu}
                    MenuListProps={{
                        'aria-labelledby': 'basic-button',
                    }}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                    <MenuItem onClick={handleOpenModalContactName}>
                        <SoftBox
                            width="2.25rem"
                            mt={0.25}
                            mr={1}
                            mb={0.25}
                            borderRadius="lg"
                        >
                            <AbcIcon fontSize="small" />
                        </SoftBox>
                        <SoftBox>
                            {contact?.name ? "Cambiar de Nombre" : "Agregar Nombre"}
                        </SoftBox>
                    </MenuItem>
                </Menu>
            </SoftBox>
            <div id="messagesContainer" style={{ overflow: "auto", height: "400px", padding: '20px' }} ref={messagesContainerRef}>
                {
                    (hasMoreMessages && !loading && (messages ?? []).length >= 7) && (
                        <SoftBox display="flex" justifyContent="center" alignItems="center" my={4}>
                            <SoftButton color="primary" onClick={loadMessages}>Cargar mas</SoftButton>
                        </SoftBox>
                    )
                }
                {
                    loading && (
                        <SoftBox display="flex" justifyContent="center" alignItems="center" my={4}>
                            <CircularProgress color="inherit" size={"40px"} />
                        </SoftBox>
                    )
                }
                {
                    messages && messages.map(itemContent)
                }
                <Lightbox
                    open={viewerToggle}
                    close={() => setViewerToggle(!viewerToggle)}
                    index={imageIndex}
                    slides={attachments.map(x => ({ src: x }))}
                />
                {/*
                <FsLightbox
                    toggler={viewerToggle}
                    sourceIndex={imageIndex}
                    sources={attachments}
                    type={"image"}
                    types={typesAttachments}
                />*/}
                <div ref={messagesEndRef} />
            </div>
            <SoftBox px={3} pt={3} pb={1}>
                <SoftBox display="flex" flexDirection="row" component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                    <FieldInput control={control} name="message" placeholder="Escribe un mensaje" disabled={contact?.blackList ?? false} />&nbsp;&nbsp;
                    <SoftButton color="info" iconOnly={true} type="submit" disabled={contact?.blackList ?? false}>
                        {
                            sending ? (
                                <Fade in={sending}>
                                    <CircularProgress color="inherit" size={"20px"} />
                                </Fade>
                            ) : (
                                <Fade in={!sending}>
                                    <SendIcon />
                                </Fade>
                            )
                        }
                    </SoftButton>
                </SoftBox>
            </SoftBox>
            <SoftBox px={3} py={1}>
                {
                    error !== null && (
                        <SoftAlert color="error">
                            {error}
                        </SoftAlert>
                    )
                }
            </SoftBox>
        </Card>
    );
}
export default Chat;