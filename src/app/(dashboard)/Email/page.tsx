'use client';
import { useEffect, useState } from 'react';
//Mui components
import Grid from '@mui/material/Grid2';
//Soft UI Dashboard PRO React components
import SoftBox from '@/components/SoftBox';
//My components
import Folders from '@/components/pages/email/Folders';
import ListEmail from '@/components/pages/email/ListEmail';
import ViewEmail from '@/components/pages/email/ViewEmail';
//Tools
import Fetch from '@/tools/fetch';
//Models
import { Email, EmailFolder, Paginate } from '@/models';

const Page = () => {
    const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
    const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
    const [folders, setFolders] = useState<EmailFolder[]>([]);
    const [loadingFolders, setLoadingsFolders] = useState<boolean>(true);
    const [page, setPage] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(false);
    const [timeElapsed, setTimeElapsed] = useState<string>('');
    const [tableInfo, setTableInfo] = useState<Paginate<Email>>({
        register: [],
        total: 0,
        start: 0,
        end: 0,
        pages: 0,
        page: 1,
    });

    const handleFolderClick = (folderId: string) => {
        setSelectedFolder(folderId);
        setSelectedEmail(null);
        setPage(1);
    };

    const handleEmailClick = (email: Email) => {
        setSelectedEmail(email);
        Fetch({ url: `/api/Email/Read/${email.id}`, method: 'POST' }).then(async (response) => {
            if (response.ok) {
                if (selectedFolder !== null) {
                    pagination("", page, 10, selectedFolder ?? "");
                }
            }
        });
    };

    const sync = () => {
        setLoading(true);
        const now = new Date();
        setTimeElapsed(`Última actualización ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`);
        Fetch({ url: '/api/Email/Sync' }).then((response) => {
            if (response.ok) {
                if (selectedFolder !== null) {
                    pagination("", page, 10, selectedFolder ?? "");
                }
            }
        }).finally(() => setLoading(false));
    }

    const pagination = (filter: string, page: number, size: number, folder: string) => {
        Fetch({ url: `/api/Email/Paginate?size=${size}&page=${page}&search=${filter}&folder=${folder}` }).then(async (response) => {
            if (response.ok) {
                const res = await response.json();
                setTableInfo({
                    register: res.register,
                    total: res.total,
                    start: res.start,
                    end: res.end,
                    pages: res.pages,
                    page: res.page,
                });
                setPage(res.page);
            }
        });
    }

    useEffect(() => {
        setLoadingsFolders(true);
        Fetch({ url: '/api/Email/Folders' }).then(async (response) => {
            if (response.ok)
            {
                const data = await response.json();
                setFolders(data);
            }
        }).finally(() => setLoadingsFolders(false));

        // Configurar el intervalo para ejecutar la función cada 120000 ms (2 minutos)
        const intervalId = setInterval(sync, 120000);

        // Limpiar el intervalo cuando el componente se desmonte
       return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        if (selectedFolder === null) return;
        pagination("", page, 10, selectedFolder ?? "");
        console.log("selectedFolder", selectedFolder);
    }, [selectedFolder, page]);

    return (
        <SoftBox pt={3} pb={3}>
            <Grid container>
                <Grid size={2} p={0.5}>
                    <Folders
                        folders={folders}
                        loading={loadingFolders}
                        selectedFolder={selectedFolder}
                        handleClick={handleFolderClick}
                    />
                </Grid>
                <Grid size={10} p={0.5}>
                    <SoftBox mb={3}>
                        {selectedEmail !== null && (
                            <ViewEmail
                                selectedEmail={selectedEmail}
                                setSelectedEmail={setSelectedEmail}
                            />
                        )}
                        {selectedEmail === null && (
                            <ListEmail
                                tableInfo={tableInfo}
                                timeElapsed={timeElapsed}
                                loading={loading}
                                setPage={setPage}
                                sync={sync}
                                handleClick={handleEmailClick}
                            />
                        )}
                    </SoftBox>
                </Grid>
            </Grid>
        </SoftBox>
    );
};

export default Page;
