/** @odoo-module **/
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { ActionpadWidget } from "@point_of_sale/app/screens/product_screen/action_pad/action_pad";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";

patch(ActionpadWidget.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
    },

    async submitOrder() {
        const order = this.pos.get_order();
        const orderLinee = order.get_selected_orderline();

        console.log('orderLine Product Page: ', orderLinee);

        if (!order) {
            console.warn('No order');
            return;
        }

        const tipPercent = this.pos.config.auto_tip_percentage || 0;
        if (tipPercent <= 0) {
            console.log('No tip');
            return;
        }

        const total = order.get_total_with_tax({ exclude_tip: false });
        const tipAmount = (total * tipPercent) / 100;

        console.log('Auto Tip %:', tipPercent, 'Amount:', tipAmount);

        const line = await this.pos.set_tip(tipAmount);
        console.log('Auto tip applied:', line);

         if (super.submitOrder){
            super.submitOrder(...arguments);
        }

    },
});
