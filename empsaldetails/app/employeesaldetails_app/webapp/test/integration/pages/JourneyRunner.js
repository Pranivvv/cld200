sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demo/employeesaldetails/employeesaldetailsapp/test/integration/pages/EmployeesList",
	"demo/employeesaldetails/employeesaldetailsapp/test/integration/pages/EmployeesObjectPage"
], function (JourneyRunner, EmployeesList, EmployeesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demo/employeesaldetails/employeesaldetailsapp') + '/test/flp.html#app-preview',
        pages: {
			onTheEmployeesList: EmployeesList,
			onTheEmployeesObjectPage: EmployeesObjectPage
        },
        async: true
    });

    return runner;
});

