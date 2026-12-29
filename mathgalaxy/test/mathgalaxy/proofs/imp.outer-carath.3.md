# 外测度 + 可切集 $\implies$ σ-代数与完备测度
`imp.outer-carath` · 推出 · strong 边 · 根 `../`

`def.outer-measure` 外测度 + `def.caratheodory-measurable` μ*-可测集 → `thm.caratheodory` Carathéodory 定理

$$\mu^*(E) = \mu^*(E\cap B_{n}) + \mu^*(E\cap B_{n}^{c}) \ge \sum_{j\le n}\mu^*(E\cap A_{j}) + \mu^*(E\cap A^{c}).$$

令 $n \to \infty$，再用可数次可加性：

$$\mu^*(E) \ge \sum_{j}\mu^*(E\cap A_{j}) + \mu^*(E\cap A^{c}) \ge \mu^*(E\cap A) + \mu^*(E\cap A^{c}) \ge \mu^*(E),$$

末项是次可加性。所以各个不等号都是等号，特别地

$$\mu^*(E) = \mu^*(E\cap A) + \mu^*(E\cap A^c),$$

故 $A \in \mathcal{M}$。再把上述不等式链中的 $E$ 换成 $E\cap A$，补集项为零，因而 $\mu^*(E\cap A) = \sum_{j}\mu^*(E\cap A_{j})$；这一步不需要消去可能无穷的公共项。结合 ①，$\mathcal{M}$ 是对可数并封闭的集合代数，即 $\sigma$-代数（可数不交并由 ②，一般可数并再换成不交并）。

> 续见 proofs/imp.outer-carath.4.md
