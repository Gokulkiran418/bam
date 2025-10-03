'use client';
/**
=========================================================
* Soft UI Dashboard PRO React - v4.0.2
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/
import React, {useEffect, useMemo, useState} from "react";

import { createEditor, Descendant } from "slate";
import { Slate, Editable, withReact } from "slate-react";

// Custom styles for the MDEditor
import SoftEditorRoot from "@/components/SoftEditor/SoftEditorRoot";

// Material Dashboard 2 PRO React context
import useSoftUIStore from "@/store/softUIStore";

interface IMDEditorProps {
  setValue?: Function;
}

const MDEditor = ({ setValue }: IMDEditorProps) => {

  return (
      <></>
  );
}

export default MDEditor;
