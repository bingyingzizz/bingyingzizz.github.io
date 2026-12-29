# 可解群的子群、商群与扩张　`thm.solvable-quotients`　·　说明
根 `../`

在应用中可以先找一个正规子群，再分别判断它与相应商群的可解性。例如 `cor.finite-p-group-solvable`。根式塔未必逐层都是底域的 Galois 扩张；特征零的根式可解性证明中，先把各层包含在对底域均为有限 Galois 扩张的塔中。若 $F\subseteq K\subseteq L$，且 $L/F$、$K/F$ 都是有限 Galois 扩张，则限制映射

$$\operatorname{Gal}(L/F)\longrightarrow\operatorname{Gal}(K/F),\qquad \sigma\longmapsto\sigma|_K$$

为满射的群同态，其核为 $\operatorname{Gal}(L/K)$，由 Galois 对应。这才是逐级由可解的正规子群与可解商群推出全群可解的实际条件，见根式塔中的 Galois 扩张与可解性判据。
