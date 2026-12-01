sap.ui.define([
  "sap/m/App",
  "sap/m/Page",
  "sap/m/GenericTile",
  "sap/m/TileContent",
  "sap/m/ImageContent",
  "sap/m/FlexBox",
  "sap/m/Title"
], function (App, Page, GenericTile, TileContent, ImageContent, FlexBox, Title) {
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

  new App({
    pages: new Page({
      title: "Cloud Lab Portal",
      content: [
        new Title({ text: "Мої застосунки", level: "H2" }).addStyleClass("sapUiSmallMargin"),
        new FlexBox({ wrap: "Wrap", items: aTiles }).addStyleClass("sapUiSmallMarginBegin")
      ]
    })
  }).placeAt("content");
});
