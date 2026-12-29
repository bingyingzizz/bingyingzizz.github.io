# 用截面的芽构造开片，再由开片恢复截面
`imp.etale-space-sheaf-equiv` · 推出 · strong 边 · 根 `../`

`def.etale-space` 局部同胚空间 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `prop.stalk-separated` 茎与分离预层 + `thm.sheaf-descent` 层的下降条件 + `thm.giraud` Giraud 定理 + `def.stalk` 茎与芽 → `prop.etale-space-sheaf-equiv` 层与局部同胚空间的等价

**由空间构造层。** 连续截面可限制到更小的开集。开覆盖上相容的截面逐点定义唯一映射，连续性与截面条件都可在各开集上检验，所以得到层。基空间上的态射与截面作后复合给出层态射，也保持恒等和复合。

**恢复层。** 把 $s\in F(U)$ 送到 $x\mapsto s_x$。由茎对分离性的刻画，此映射单射。反过来，任一连续截面在每个点附近都落在某个基开片内，在那里必是该片对应的截面所给的芽图。各局部代表在交上逐点同芽，由单射性相等，因而唯一粘合。这一双射与限制和层态射均相容。

> 续见 proofs/imp.etale-space-sheaf-equiv.4.md
