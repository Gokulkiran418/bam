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
import CircularProgress from "@mui/material/CircularProgress";
//Libraries
import Lightbox, { Slide, SlideImage, SlideVideo } from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import mime from 'mime';

//My components
import ItemMessage from "@/components/pages/mensajes/Whatsapp/ItemMessage";
//Models
import { ContactWhatsapp, PhoneNumber, Whatsapp } from "@/models";
//store
import useWhatsappStore from "@/store/whatsappStore";
import useSoftUIStore from "@/store/softUIStore";
//Hooks
import useText from "@/tools/useText";
import Fetch from "@/tools/fetch";
//images
import user from "@/assets/images/user.png";
import MenuSettings from "@/components/pages/mensajes/Whatsapp/MenuSettings";
import ChatFooter from "./ChatFooter";

interface ChatProps {
    message: string;
}
const Chat = () => {
    const [viewerToggle, setViewerToggle] = useState<boolean>(false);
    const [imageIndex, setImageIndex] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreMessages, setHasMoreMessages] = useState(true);
    const [skip, setSkip] = useState<number>(7);
    const [scrollTop, setScrollTop] = useState<number>(0);
    const [scrollHeight, setScrollHeight] = useState<number>(0);
    const [loadMessagesButton, setLoadMessagesButton] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const messagesContainerRef = useRef<HTMLDivElement | null>(null);
    const contactWhatsappRef = useRef<ContactWhatsapp | null>(null);

    const { darkMode } = useSoftUIStore();
    const { contact, phone, whatsapps, imagesLoaded, addWhatsapps, insertWhatsappWebhook } = useWhatsappStore();
    const phonepRef = useRef<PhoneNumber | null>(phone);

    const { phoneFormat } = useText(contact?.phoneNumber)
    const { format, country } = phoneFormat();
    
    let date = "";

    


    const handleViewerToggle = (image: string) => {
        let index = attachments.findIndex(x => x === `${process.env.NEXT_PUBLIC_API_URL}/Whatsapp/${image}`);
        setImageIndex(index);
        setViewerToggle(!viewerToggle);
    }

    const attachments = useMemo(() => {
        if (whatsapps === null) return [];
        return whatsapps.filter(x => x.attachment !== undefined && x.attachment !== null).map(message => message.attachment!.map(attachment => `${process.env.NEXT_PUBLIC_API_URL}/Whatsapp/${attachment}`)).flat();
    }, [whatsapps]);
    const slides: Slide[] = attachments.map((url) => {
        const isVideo = url.endsWith(".mp4");
        if (isVideo) {
            const videoSlide: SlideVideo = {
                type: "video",
                sources: [
                    {
                        src: url,
                        type: "video/mp4",
                    }

                ]
            }
            return videoSlide;
        }
        const imageSlide: SlideImage = {
            src: url,
        };
        return imageSlide;
    });

    const loadMessages = () => {
        setLoading(true);
        setScrollHeight(messagesContainerRef!.current!.scrollHeight);
        setScrollTop(messagesContainerRef!.current!.scrollTop);
        const url = `/api/Twilio/Whatsapp/Get?from=%2B${phone!.dial}${phone!.phone}&to=${contact!.phoneNumber.replace("+", "%2B")}&skip=${skip}&limit=${7}`;
        Fetch({ url: url }).then(async (data) => {
            if (data.ok) {
                setLoadMessagesButton(true);
                setSkip(currentSkip => currentSkip + 7);
                const result: Whatsapp[] = await data.json();
                if (result.length < 7) {
                    setHasMoreMessages(false);
                }
                addWhatsapps(result);
            }
            else {
                console.log('error');
            }
        }).finally(() => setLoading(false));
    }
    const itemContent = (message: Whatsapp, index: number) => {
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
            <Fragment key={'whatsapp-' + index}>
                {separator}
                <ItemMessage message={message} handleViewerToggle={handleViewerToggle} />
            </Fragment>
        )
    }
    const getLastMessageNotFromMe = (messages: Whatsapp[], number: string): Whatsapp | undefined => {
        return messages
            .filter(message => message.from !== number)
            .sort((a, b) => new Date(b.creationOn).getTime() - new Date(a.creationOn).getTime())
            .at(0)
    }
    useEffect(() => {
        if (loadMessagesButton === true) {
            setLoadMessagesButton(false);
            messagesContainerRef!.current!.scrollTop = messagesContainerRef!.current!.scrollHeight - scrollHeight + scrollTop;
        }
        else if (messagesEndRef.current) {
            messagesEndRef!.current!.scrollIntoView({ behavior: 'smooth' });
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [imagesLoaded, whatsapps]);

    useEffect(() => {
        setHasMoreMessages(true);
        contactWhatsappRef.current = contact;
    }, [contact]);
    return (
        <Card>
            <SoftBox p={3} display="flex" flexDirection="row" justifyContent="space-between" shadow="md" bgColor={darkMode ? undefined : "grey-200"} mb={1}>
                <SoftBox display="flex" flexDirection="row">
                    <SoftAvatar src={`${user.src}`} bgColor="light" alt="Avatar" variant="round" sx={{ img: { width: '50%' } }} />
                    <SoftBox display="flex" flexDirection="column" ml={1}>
                        <SoftTypography variant="h6">
                            {format}
                            {
                                contact?.status && (
                                    <SoftBadge
                                        badgeContent={contact.status}
                                        size="xs"
                                        variant="contained"
                                        color={'primary'}
                                        style={{ fontSize: "15px" }}
                                        circular={false}
                                        max={999}
                                    />
                                )
                            }
                        </SoftTypography>
                        <SoftTypography variant="caption">{contact?.date}</SoftTypography>
                    </SoftBox>
                </SoftBox>
                <MenuSettings />
            </SoftBox>

            <div id="messagesContainer" style={{ overflow: "auto", height: "400px", padding: '20px' }} ref={messagesContainerRef}>
                {
                    (hasMoreMessages === true && loading == false && (whatsapps ?? []).length >= 7) && (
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
                    whatsapps && whatsapps.map(itemContent)
                }
                <Lightbox
                    open={viewerToggle}
                    close={() => setViewerToggle(!viewerToggle)}
                    index={imageIndex}
                    slides={slides}
                    plugins={[Video]}
                />

                <div ref={messagesEndRef} />
            </div>
            <ChatFooter/>
        </Card>
    );
}
export default Chat;
