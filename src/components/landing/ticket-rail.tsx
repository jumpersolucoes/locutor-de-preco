import { useEffect, useState } from "react";

const orders = [
  ["Calabresa G", "1x Refri 2L", "62,90", "1,2 km"],
  ["Margherita G", "", "54,90", "0,8 km"],
  ["Frango c/ catupiry G", "1x Refri 2L", "67,90", "2,1 km"],
  ["Portuguesa G", "", "58,90", "1,5 km"],
  ["½ Mussarela ½ Calabresa", "1x Refri 2L", "61,90", "0,6 km"],
  ["Quatro queijos G", "", "64,90", "1,9 km"],
];

function makeOrder(id: number) {
  const [pizza, extra, total, distance] = orders[(id - 1) % orders.length]!;
  const minutes = 20 * 60 + 15 + (id - 7) * 6;
  const hour = Math.floor(minutes / 60) % 24;
  const minute = ((minutes % 60) + 60) % 60;
  return { id, pizza, extra, total, distance, time: `SÁB ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}` };
}

type Order = ReturnType<typeof makeOrder>;

function Ticket({ order, old = false }: { order: Order; old?: boolean }) {
  return (
    <div className={`tk ${old ? "old" : "in"}`}>
      <div className="tk-row"><b>PEDIDO #{String(order.id).padStart(2, "0")}</b><span>{order.time}</span></div>
      <hr />
      <div>1x {order.pizza}</div>
      {order.extra && <div>{order.extra}</div>}
      <hr />
      <div className="tk-row"><b>TOTAL</b><b>R$ {order.total}</b></div>
      <div>Entrega · {order.distance}</div>
    </div>
  );
}

export function TicketRail() {
  const [current, setCurrent] = useState(() => makeOrder(8));
  const [previous, setPrevious] = useState(() => makeOrder(7));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setCurrent((order) => {
        setPrevious(order);
        return makeOrder(order.id >= 20 ? 1 : order.id + 1);
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="rail" aria-hidden="true">
      <div className="rail-bar" />
      <div className="tickets"><Ticket order={previous} old /><Ticket order={current} /></div>
      <div className="goal">
        <div className="goal-top"><span>Meta do método</span><span><b>{String(current.id).padStart(2, "0")}</b>/20 vendas</span></div>
        <div className="goal-bar"><i style={{ transform: `scaleX(${current.id / 20})` }} /></div>
        <p className="goal-note">Exemplo ilustrativo</p>
      </div>
    </div>
  );
}
