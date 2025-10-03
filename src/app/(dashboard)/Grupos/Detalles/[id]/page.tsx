'use client'
import React, { useEffect, useState } from 'react';
// Soft UI components
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';
import Form from '@/components/pages/grupos/Form';
//Mui components
import Fetch from '@/tools/fetch';
import { toast } from 'sonner';
import { Group } from '@/models';
import SkeletonForm from '@/components/pages/grupos/SkeletonForm';
import Grow from '@mui/material/Grow';
import { useParams } from 'next/navigation';

interface EditProps {
    params : { id: string }
}
const New = () => {
    const params = useParams();
    const [ loading, setLoading ] = useState(true);
    const [ group, setGroup ] = useState<Group>();
    useEffect(()=>{
        setLoading(true);
        Fetch({url:`/api/Groups/${params.id}`, method:'GET'}).then(async(response)=>{
            if(response.ok){
                const data = await response.json();
                setGroup(data);
            }else{
                toast.error(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                        <SoftTypography  variant="caption">Hubo un error al cargar la información</SoftTypography>
                    </SoftBox>
                );
            }
        }).catch((error)=>{
            toast.error(
                <SoftBox p={1} display="flex" flexDirection="column">
                    <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                    <SoftTypography  variant="caption">Hubo un error al cargar la información</SoftTypography>
                </SoftBox>
            );
        }).finally(()=>{
            setLoading(false);
        });
    },[params.id]);
    return (
        <SoftBox pt={3} pb={3}>
            {
                loading ? <SkeletonForm/> : <Grow in><div><Form group={group}/></div></Grow>
            }
        </SoftBox>
    );
};

export default New;