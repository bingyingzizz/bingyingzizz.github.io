# 先处理单个向量，再用有限直和同时匹配多个向量
`imp.burnside` · 推出 · strong 边 · 根 `../`

`thm.semisimple-characterizations` 半单表示的等价刻画 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `prop.unital-representation-module` 含幺表示与左模的对应 → `thm.burnside-surjectivity` 半单表示的双中心化子定理

**第二步（有限组）。** 由有限直和的自同态矩阵公式， $\operatorname{End}_A(V^n)$ 由全体矩阵 $(g_{kl})$、$g_{kl}\in A'$ 组成，即 $M_n(A')$。$f\in A''$ 与每个 $g_{kl}$ 交换，故对角映射 $f^{\oplus n}$ 与整个 $M_n(A')$ 交换：
$$f\Bigl(\sum_l g_{kl}x_l\Bigr)=\sum_l g_{kl}f(x_l).$$
所以 $f^{\oplus n}\in\operatorname{End}_{\operatorname{End}_A(V^n)}(V^n)$。对 $V^n$ 中的向量 $(v_1,\ldots,v_n)$ 用第一步，得 $a\in A$ 使 $av_i=f(v_i)$ 对所有 $i$ 成立。

> 续见 proofs/imp.burnside.4.md
