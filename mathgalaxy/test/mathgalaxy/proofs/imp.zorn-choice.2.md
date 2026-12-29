# 用极大部分选择函数推出选择公理
`imp.zorn-choice` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `thm.product` 笛卡尔积存在 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 + `ax.union` 并集公理 + `prop.subset-laws` 包含关系与两边互包判据 → `ax.choice` 选择公理

由 `prop.subset-laws`，按包含关系 $\subseteq$ 排序。$\mathcal{F} \ne \emptyset$（空函数在 $\mathcal{F}$ 中），且 $(\mathcal{F}, \subseteq )$ 是偏序集。

**② 每个链有上界**：设 $\mathcal{D} \subseteq \mathcal{F}$ 是 $\subseteq$链，令 $f = \bigcup \mathcal{D}$。$\mathcal D$ 为空时 $f$ 是空函数。

> 续见 proofs/imp.zorn-choice.3.md
