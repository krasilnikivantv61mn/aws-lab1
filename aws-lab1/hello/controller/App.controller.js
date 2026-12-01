sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";
  return Controller.extend("lab.hello.controller.App", {
    onPress: function () {
      var sMsg = this.getOwnerComponent().getModel("i18n").getResourceBundle().getText("toast");
      MessageToast.show(sMsg);
    },
    onNavBack: function () {
      window.location.href = "../index.html";
    }
  });
});
