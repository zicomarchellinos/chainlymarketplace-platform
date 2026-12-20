"use strict";
// ChainlyMarketplace store: orders + VA registry mirror of the demo model.
function createStore(){
  const orders=new Map(), vas=new Map(); let seq=1000;
  return {
    createOrder(items,method="va",now=Date.now()){
      if(!Array.isArray(items)||!items.length) throw new Error("empty cart");
      const subtotal=items.reduce((a,i)=>a+i.price*i.qty,0);
      const shipping=subtotal>=500000?0:15000; seq++;
      const id="CM"+String(now).slice(-8)+seq, unique=seq%900+100;
      const amount=subtotal+shipping+unique;
      const va="8808"+String(now).slice(-8)+String(seq).padStart(4,"0");
      const order={id,items,subtotal,shipping,unique,amount,va,method,status:"waiting",
        created:now,expiry:now+2*3600*1000,credited:false};
      orders.set(id,order);
      vas.set(va,{va,orderId:id,amount,status:"waiting",expiry:order.expiry,
        name:"ChainlyMarketplace — Order #"+id,merchant:"ChainlyMarketplace"});
      return order;
    },
    getOrder(id){return orders.get(id)||null},
    getVa(va){return vas.get(va)||null},
    payVa(va,ref,now=Date.now()){
      const v=vas.get(va); if(!v) throw new Error("va not found");
      if(v.status==="paid") return {va:v,order:orders.get(v.orderId),duplicate:true};
      if(now>v.expiry){v.status="expired";const o=orders.get(v.orderId);if(o)o.status="expired";throw new Error("va expired")}
      if(v.status!=="waiting") throw new Error("va "+v.status);
      v.status="paid"; v.paidAt=new Date(now).toISOString(); v.ref=ref;
      const o=orders.get(v.orderId); o.status="processing"; o.paidAt=v.paidAt; o.payRef=ref; o.credited=true;
      return {va:v,order:o};
    },
    cancelOrder(id){const o=orders.get(id);if(!o||o.status!=="waiting")return false;
      o.status="cancelled";const v=vas.get(o.va);if(v&&v.status==="waiting")v.status="cancelled";return true},
    stats(){const all=[...orders.values()];
      return {orders:all.length,omzet:all.filter(o=>["processing","shipped","done"].includes(o.status))
        .reduce((a,o)=>a+o.amount,0),waiting:all.filter(o=>o.status==="waiting").length}}
  };
}
module.exports={createStore};
