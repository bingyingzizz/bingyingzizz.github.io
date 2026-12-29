# 对投影在群上取平均
`imp.maschke` · 推出 · strong 边 · 根 `../`

`prop.subspace-complement` 补空间的存在与商空间的实现 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 + `thm.semisimple-characterizations` 半单表示的等价刻画 + `thm.semisimple-iff-direct-sum-of-simples` 半单模等价于单子模的直和 + `ex.regular-representation` 正则表示 + `def.semisimple-algebra` 半单代数 + `prop.idempotent-splitting` 幂等算子与有序直和分解 → `thm.maschke` Maschke 定理

给定有限维表示 $V$ 及子表示 $W$。由补空间的存在性先取一个线性补空间（不要求它不变），再由幂等算子与有序直和分解的对应取线性投影 $p:V\to W$，使 $p|_W$ 为恒等。这个投影未必和群作用交换。因为 $|G|$ 在域中可逆，可以平均：
$$P(v)=\frac1{|G|}\sum_{g\in G}g\,p(g^{-1}v).$$
每一项都落在 $W$。若 $w\in W$，则 $g^{-1}w\in W$，所以每一项都等于 $w$，从而 $P(w)=w$。

> 续见 proofs/imp.maschke.2.md
