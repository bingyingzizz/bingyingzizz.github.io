# 拼接两组权重，再用凸集的封闭性
`imp.convex-hull-combinations` · 推出 · strong 边 · 根 `../`

`def.convex-hull` 凸包 + `prop.convex-finite-combinations` 凸集的有限凸组合判据 + `def.convex-set` 凸集 → `prop.convex-hull-combinations` 凸包的有限凸组合刻画

记 $D$ 为 $S$ 中的点的全体有限凸组合构成的集合。单项权重取一就得到 $S\subseteq D$。由 `prop.convex-finite-combinations`，每个包含 $S$ 的凸集都包含 $D$，取交得到 $D\subseteq\operatorname{conv}(S)$。

任取 $u,v\in D$，分别用权重 $(\lambda_i)$ 和 $(\mu_j)$ 表示。对 $0\le t\le1$，将两列点依次排在一起，赋予权重 $(1-t)\lambda_i$ 和 $t\mu_j$。它们非负，总和为 $(1-t)+t=1$，所给的点就是 $(1-t)u+tv$。于是 $D$ 凸。

因此 $D$ 本身参加定义凸包的交，故 $\operatorname{conv}(S)\subseteq D$。两者相等，且这是包含 $S$ 的最小凸集。若 $S$ 为空，就取不到任何非空有限列，故 $D$ 也为空。
