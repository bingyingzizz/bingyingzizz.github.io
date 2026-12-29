# 对偶化自由消解，逐列计算映射锥
`imp.banach-discrete-dual-tensor` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom + `prop.exact-to-triangle` 正合列给出导出三角 + `def.mapping-cone` 映射锥 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `prop.discrete-cond-rhom-constant` 离散群的导出张量积与内部 Hom 的有限生成条件 → `prop.rhom-dual-tensor` 离散对偶的导出 Hom 与导出张量

**第二步。** 由 `prop.exact-to-triangle` 将短正合列化为导出三角。固定第二变量 $N$，内部导出 Hom 在第一变量反变，因而得到三角
$$\operatorname{RHom}(T^{B},N)\xrightarrow{\ (f^{*})^{*}\ }\operatorname{RHom}(T^{A},N)\longrightarrow\operatorname{RHom}(M^{\vee},N)\longrightarrow.$$
由 `lem.rhom-torus-product`，$\operatorname{RHom}(T^{B},N)\cong\bigoplus_{B}N[-1]$，第 $b$ 个直和项经由投影 $\mathrm{pr}_b$ 的拉回嵌入；$A$ 同理。因为 

> 续见 proofs/imp.banach-discrete-dual-tensor.4.md
