# 对投影在群上取平均
`imp.maschke` · 推出 · strong 边 · 根 `../`

`prop.subspace-complement` 补空间的存在与商空间的实现 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 + `thm.semisimple-characterizations` 半单表示的等价刻画 + `thm.semisimple-iff-direct-sum-of-simples` 半单模等价于单子模的直和 + `ex.regular-representation` 正则表示 + `def.semisimple-algebra` 半单代数 + `prop.idempotent-splitting` 幂等算子与有序直和分解 → `thm.maschke` Maschke 定理

对 $h\in G$，以 $g=hk$ 换元得到
$$P(hv)=\frac1{|G|}\sum_{k\in G}hk\,p(k^{-1}v)=hP(v).$$
故 $\ker P$ 对群作用稳定。由 $\operatorname{im}P=W$ 且 $P|_W=\operatorname{id}_W$ 得 $P^2=P$，由幂等算子与有序直和分解的对应得到 $V=W\oplus\ker P$。由群表示与群代数的对应和半单表示的补空间判据，$V$ 半单。

> 续见 proofs/imp.maschke.3.md
