# 比较投射消解在 Hom 和张量下的次数
`imp.shriek-tor-obstruction` · 推出 · strong 边 · 根 `../`

`prop.ext-zmod-four` 模四剩余类环上各次 Ext 均可非零 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `thm.analytic-modules` 解析环上的完备模与完备复形 → `ex.shriek-tor-obstruction` 非 Tor 独立基变换下扭转公式失效

由 `prop.solid-shriek-laws`，闭浸入的紧支撑推前为限制标量，其右伴随是内导出 Hom。具体地，记上述置于非正次的自由消解为 $P$，只保留次数 $-m$ 至 $0$ 的子复形为 $P_m$。由 `thm.analytic-modules`，完备模的直和与积可在凝聚态模中计算，在极不连通探针上逐项正合。故 $P\simeq\operatorname{hocolim}_m P_m$，因为直和上的恒等减移位单射，余核逐项就是 $P$。对 $N=R,k$，内导出 Hom 在第一变量把此余极限变为同伦逆极限。每个有限段由单位对象的移位经有限次取锥得到，故用普通内 Hom 复形即可计算。所得逆塔在每一次逐项最终恒定，乘积上的

> 续见 proofs/imp.shriek-tor-obstruction.3.md
