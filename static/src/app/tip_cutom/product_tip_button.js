/** @odoo-module **/

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";

patch(ControlButtons.prototype, {

    setup() {
        this.pos = usePos();
        super.setup();
        console.log("ProductScreen");
    },

    async addTip() {
        await PaymentScreen.prototype.addTip.call(this);
    },
});