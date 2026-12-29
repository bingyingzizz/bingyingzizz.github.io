# 把推导的每一行改写成以 $\sigma$ 为假设的蕴含式
`imp.deduction-theorem` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 → `thm.deduction-theorem` 演绎定理

**从右到左。** 若 $\Gamma\vdash\sigma\to\theta$，在推导后引用前提 $\sigma$，再用分离规则得到 $\theta$。

**从左到右。** 取从 $\Gamma\cup\{\sigma\}$ 到 $\theta$ 的推导。对行数归纳，证明若某行为 $\psi$，所依赖的前提集为 $D$，则有 $\sigma\to\psi$ 的推导，其末行依赖的前提都属于 $D\setminus\{\sigma\}$。

若 $\sigma\notin D$，只保留得到 $\psi$ 所需的各行，它们引用的前提恰为 $D$。再由重言式 $\psi\to(\sigma\to\psi)$ 和分离规则得到 $\sigma\to\psi$。逻辑公理以及引用 $\sigma$ 以外的前提都属于这种情形。若该行就是引用前提 $\sigma$，则 $\sigma\to\sigma$ 是重言式，不需要前提。

> 续见 proofs/imp.deduction-theorem.2.md
