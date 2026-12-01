sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
  "use strict";
  return Controller.extend("lab.suppliers.controller.App", {
    onSearch: function (oEvent) {
      var sQuery = oEvent.getParameter("query");
      var aFilters = sQuery ? [new Filter("CompanyName", FilterOperator.Contains, sQuery)] : [];
      this.byId("suppliersTable").getBinding("items").filter(aFilters);
    },
    onNavBack: function () {
      window.location.href = "../index.html";
    }
  });
});
