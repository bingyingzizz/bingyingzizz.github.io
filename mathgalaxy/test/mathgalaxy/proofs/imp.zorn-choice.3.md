# 用极大部分选择函数推出选择公理
`imp.zorn-choice` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `thm.product` 笛卡尔积存在 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 + `ax.union` 并集公理 + `prop.subset-laws` 包含关系与两边互包判据 → `ax.choice` 选择公理

$f$ 是函数：若 $(i, a), (i, a') \in f$，则它们分别属于某个 $f_{1}, f_{2} \in \mathcal{D}$；$\mathcal{D}$ 是链，不妨设 $f_{1} \subseteq f_{2}$，于是 $(i, a), (i, a') \in f_{2}$，而 $f_{2}$ 是函数，故 $a = a'$。
$f \in \mathcal{F}$：$\operatorname{dom} f = \bigcup _{g \in \mathcal{D}} \operatorname{dom} g \subseteq I$，且对 $i \in \operatorname{dom} f$ 有 $f(i) \in A_i$。
$f$ 是 $\mathcal{D}$ 的上界：$f \supseteq g$ 对一切 $g \in \mathcal{D}$ 成立。

**③ 应用 `lem.zorn`**，取 $(\mathcal{F}, \subseteq )$ 的极大元 $f$。

> 续见 proofs/imp.zorn-choice.4.md
