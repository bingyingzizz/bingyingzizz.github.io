# 对偶化自由消解，逐列计算映射锥
`imp.banach-discrete-dual-tensor` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom + `prop.exact-to-triangle` 正合列给出导出三角 + `def.mapping-cone` 映射锥 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `prop.discrete-cond-rhom-constant` 离散群的导出张量积与内部 Hom 的有限生成条件 → `prop.rhom-dual-tensor` 离散对偶的导出 Hom 与导出张量

**第三步。** 三角的第三项同构于首箭头的映射锥。将两端共同的位移移到锥外，得到
$$\operatorname{RHom}(M^{\vee},N)\cong\operatorname{cone}\bigl(N^{(B)}\xrightarrow{f\otimes1}N^{(A)}\bigr)[-1].$$
括号内的映射锥在 $-1,0$ 次分别为 $N^{(B)},N^{(A)}$，微分是 $f\otimes1$。它正是自由消解与 $N$ 张量得到的两项复形。常值化与导出张量相容（`prop.discrete-cond-rhom-constant` 第 1 条）。故


> 续见 proofs/imp.banach-discrete-dual-tensor.6.md
