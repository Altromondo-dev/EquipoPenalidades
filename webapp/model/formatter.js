sap.ui.define([], function () {
    "use strict";

    return {

        iconReg: function (sReg) {
            if(sReg === "X"){
            	return "sap-icon://accept";
            } else {
            	return "sap-icon://decline";
            }
        },
        
        colorReg: function (sReg) {
            if(sReg === "X"){
            	return "#3fa45b";
            } else {
            	return "#dc0d0e";
            }
        },
        formatDateFromYYYYMMDD: function (sDate) {
            if (!sDate || sDate.length !== 8) return "";
        
            const sYear = sDate.slice(0, 4);
            const sMonth = sDate.slice(4, 6);
            const sDay = sDate.slice(6, 8);
        
            return `${sDay}.${sMonth}.${sYear}`;
        }
        
        
    };

});