/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["helloworldfront/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
