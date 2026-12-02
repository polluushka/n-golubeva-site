'use client';

import { useEffect } from "react";
import calculateHeightHeader from "@/app/functions/calculateHeightHeader";
import calculateWorksGrid from "@/app/functions/calculateWorksGrid";

const ClientFunctions = () => {
    useEffect(() => {
        calculateHeightHeader();
        calculateWorksGrid();
    }, []);

    return null;
}

export default ClientFunctions;