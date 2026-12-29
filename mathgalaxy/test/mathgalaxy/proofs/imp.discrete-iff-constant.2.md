# 常预层的泛性质与有限闭开分划
`imp.discrete-iff-constant` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `prop.condensed-criterion` 凝聚态集的刻画 + `thm.sheafification` 层化 → `prop.discrete-iff-constant` 离散即常

 中常预层的层化泛性质。
**(1) 推出 (3)。** 每个 $f$ 经有限离散商 $S\to f(S)$ 分解。两个商 $S\to Q_i$ 有共同细化 $S\to\operatorname{im}(S\to Q_1\times Q_2)$。若两个代表在 $S$ 上相同，它们在此共同细化上相同，因为到像的映射满。故比较为双射。
**(3) 推出 (1)。** 令 $E=X(*)$ 取离散拓扑。对有限离散 $Q$，沿各点限制给出自然双射 $X(Q)\cong E^Q$。由 (3) 每个 $x\in X(S)$ 由某个有限商上的截面拉回，故逐点求值 $s\mapsto s^*x$ 连续到离散集 $E$。这个映射 $X(S)\to C(S,E)$ 按前一步的有限商比较为双射，且由点的复合律对 $S$ 自然。

> 第一步直接验证凝聚态景上的常层泛性质，最后一步的比较映射由逐点求值给出。
