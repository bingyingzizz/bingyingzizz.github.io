# 用两筛的交归约到包含情形
`imp.sieve-nested-transitivity` · 推出 · strong 边 · 根 `../`

`def.grothendieck-topology` Grothendieck 拓扑 → `prop.topology-alternative-axiom` 拓扑公理的替代形式

原传递公理当然蕴含限制在嵌套筛上的版本。若 $R\subseteq R'$ 且 $R$ 覆盖，则对每个 $f\in R(Y)$，$f^*R'$ 是最大筛，故覆盖。由传递性 $R'$ 覆盖。
反之，设 $S$ 覆盖且对每个 $f\in S(Y)$ 有 $f^*R$ 覆盖。此时 $f^*(R\cap S)=f^*R$，因为 $f^*S=h_Y$。对 $R\cap S\subseteq S$ 使用嵌套版本，得 $R\cap S$ 覆盖，再由向上封闭性得 $R$ 覆盖。
