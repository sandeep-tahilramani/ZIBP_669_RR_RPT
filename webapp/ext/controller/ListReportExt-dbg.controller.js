sap.ui.controller("com.chobani.zibp_669_rr_rpt.ext.controller.ListReportExt", {

	onInit: function () {
		this.getView().byId("listReport").setProperty("useExportToExcel", true)
	}
});