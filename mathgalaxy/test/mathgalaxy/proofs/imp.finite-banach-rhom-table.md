# 由 $\operatorname{RHom}(\mathbb{R},\mathbb{R})=\mathbb{R}$ 与双变量可加性
`imp.finite-banach-rhom-table` · 推出 · strong 边 · 根 `../`

`table.rhom-zrt` 整数群、实数群与圆群的导出 Hom + `def.banach-space` Banach 空间 + `thm.norm-equiv-finite-dim` 有限维范数等价 → `ex.finite-banach-rhom` 有限维 Banach 空间之间的导出 Hom

这里取凝聚态阿贝尔群的导出内 Hom，实线性映射空间带通常的有限维拓扑。有限维实赋范空间上范数都等价（`thm.norm-equiv-finite-dim`），故作为凝聚态阿贝尔群 $M \cong \mathbb{R}^{m}$、$N \cong \mathbb{R}^{n}$。$\operatorname{RHom}$ 对两个变量都可加，所以
$$\operatorname{RHom}(M, N) \cong \operatorname{RHom}(\mathbb{R}, \mathbb{R})^{mn}.$$
由计算表（`table.rhom-zrt`），右边的每一项是 $\mathbb{R}$，集中在 $0$ 次；那里的同构是沿 $\mathbb{Z} \to \mathbb{R}$ 的限制 $\varphi \mapsto \varphi(1)$，逆为 $r \mapsto (x \mapsto rx)$，即 $\operatorname{Hom}_{\mathbb{R}}(\mathbb{R}, \mathbb{R})$。于是 

> 续见 proofs/imp.finite-banach-rhom-table.2.md
