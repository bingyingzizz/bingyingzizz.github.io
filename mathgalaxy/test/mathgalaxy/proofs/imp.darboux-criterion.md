# 可积的定义 $\implies$ Darboux 判据
`imp.darboux-criterion` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `def.darboux-sum` 上和与下和 + `prop.darboux-refinement` Darboux 和的夹逼与加细单调性 → `thm.darboux-criterion` Darboux 判据

记 $L^{*} := \sup_P L(f, P)$、$U^{*} := \inf_P U(f, P)$（$f$ 有界，$m_i, M_i$ 为 $f$ 在小区间上的下、上确界，$M := \sup|f|$）。

由 `prop.darboux-refinement` 得 $L^{*} \le U^{*}$。再者，若 $P$ 有 $r$ 个分点，则对任意分割 $Q$，$P \cup Q$ 相对 $Q$ 至多拆开 $r$ 个小区间，每个的 $L$ 的改变量 $\le 2M\|Q\|$、$U$ 同理，所以

$$L(f, Q) \ge L(f, P \cup Q) - 2Mr\|Q\| \ge L(f, P) - 2Mr\|Q\|, \qquad U(f, Q) \le U(f, P) + 2Mr\|Q\|. \tag{*}$$

> 续见 proofs/imp.darboux-criterion.2.md
