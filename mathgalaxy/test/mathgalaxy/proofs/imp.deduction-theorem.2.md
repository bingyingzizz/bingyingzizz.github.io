# 把推导的每一行改写成以 $\sigma$ 为假设的蕴含式
`imp.deduction-theorem` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 → `thm.deduction-theorem` 演绎定理

设 $\sigma\in D$，且该行由 $\chi$ 和 $\chi\to\psi$ 用分离规则得到。归纳假设给出 $\sigma\to\chi$ 和 $\sigma\to(\chi\to\psi)$。由重言式
$$(\sigma\to(\chi\to\psi))\to((\sigma\to\chi)\to(\sigma\to\psi))$$
和两次分离规则得到 $\sigma\to\psi$，所用前提仍在 $D\setminus\{\sigma\}$ 中。

设 $\sigma\in D$，且该行为由 $\chi$ 推广所得的 $\forall x\,\chi$。推广规则要求 $x$ 不在 $D$ 的任何公式中自由出现，因而不在 $\sigma$ 中自由出现，也不在 $D\setminus\{\sigma\}$ 的公式中自由出现。对归纳假设给出的 $\sigma\to\chi$ 可以推广，得到 $\forall x(\sigma\to\chi)$。因为 $x$ 不在 $\sigma$ 中自由出现，第二条量词公理和分离规则给出 $\sigma\to\forall x\,\chi$。归纳完成，对末行使用它便得 $\Gamma\vdash\sigma\to\theta$。

> 续见 proofs/imp.deduction-theorem.3.md
