sap.ui.define([
  "sap/m/App",
  "sap/m/Page",
  "sap/m/GenericTile",
  "sap/m/TileContent",
  "sap/m/ImageContent",
  "sap/m/FlexBox",
  "sap/m/Title",
  "sap/m/Button",
  "sap/m/List",
  "sap/m/StandardListItem",
  "sap/ui/model/json/JSONModel"
], function (App, Page, GenericTile, TileContent, ImageContent, FlexBox, Title, Button, List, StandardListItem, JSONModel) {
  "use strict";

  // Плитки порталу: аналог сайту SAP Build Work Zone
  var aApps = [
    {
      header: "Hello World App",
      subheader: "SAPUI5 на AWS Amplify",
      icon: "sap-icon://hello-world",
      url: "hello/index.html"
    },
    {
      header: "Suppliers App",
      subheader: "Northwind OData через API Gateway",
      icon: "sap-icon://supplier",
      url: "suppliers/index.html"
    }
  ];

  var aTiles = aApps.map(function (oApp) {
    return new GenericTile({
      header: oApp.header,
      subheader: oApp.subheader,
      press: function () {
        window.location.href = oApp.url;
      },
      tileContent: new TileContent({
        content: new ImageContent({ src: oApp.icon })
      })
    }).addStyleClass("sapUiTinyMarginBegin sapUiTinyMarginTop");
  });

  // Сповіщення: аналог Notifications у SAP Build Work Zone
  var oModel = new JSONModel({ items: [], count: "0" });

  function loadNotifications() {
    fetch("/api/notifications")
      .then(function (r) { return r.json(); })
      .then(function (aItems) {
        oModel.setData({ items: aItems, count: String(aItems.length) });
      })
      .catch(function () { /* портал працює і без сповіщень */ });
  }

  var oList = new List({
    headerText: "Сповіщення",
    noDataText: "Сповіщень немає",
    items: {
      path: "/items",
      template: new StandardListItem({
        title: "{title}",
        description: "{text}",
        info: "{createdAt}",
        icon: "sap-icon://bell"
      })
    }
  }).addStyleClass("sapUiSmallMargin");

  var oApp = new App({
    pages: new Page({
      title: "Cloud Lab Portal",
      headerContent: [
        new Button({
          icon: "sap-icon://bell",
          text: "{/count}",
          tooltip: "Сповіщення",
          press: function () { oList.getDomRef() && oList.getDomRef().scrollIntoView(); }
        })
      ],
      content: [
        new Title({ text: "Мої застосунки", level: "H2" }).addStyleClass("sapUiSmallMargin"),
        new FlexBox({ wrap: "Wrap", items: aTiles }).addStyleClass("sapUiSmallMarginBegin"),
        oList
      ]
    })
  });
  oApp.setModel(oModel);
  oApp.placeAt("content");

  loadNotifications();
  setInterval(loadNotifications, 30000);
});
