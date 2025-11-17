/** @odoo-module **/
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { patch } from "@web/core/utils/patch";

patch(PosStore.prototype, {
    onClickBackButton() {

        const order = this.get_order();

        const tipLine = order.get_orderlines().find((line) => line.full_product_name === "Tips");

        const tiplineArray = order.get_orderlines().map((lineName) => lineName.full_product_name);

        console.log('Tip Line Array: ',tiplineArray);

        console.log('Tip found: ', tipLine);

        if (tipLine) {
            order.removeOrderline(tipLine);
            console.log("removed tipline....");
        }


        console.log('Order Line: ', order);
        console.log('Button Clickedd....', order.tip_amount);

        if (order && order.tip_amount) {
            order.tip_amount = 0;
            console.log("Tip removed on back navigation");
        }

        if (super.onClickBackButton){
            super.onClickBackButton(...arguments);
        }
    },
});