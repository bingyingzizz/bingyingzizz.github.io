# 逐对选取辛基向量，在正交补上归纳
`imp.symplectic-normal-form` · 推出 · strong 边 · 根 `../`

`def.symplectic-form` 辛形式 + `prop.alternating-sign` 交错性与置换变号 + `prop.form-splitting` 非退化子空间的正交分解 → `thm.symplectic-normal-form` 辛标准形定理

反过来，在任意偶数维空间上任选一组基，按辛基的配对表指定双线性型。坐标为 $(x,y)$ 的向量与自身配对为 $x^{\mathsf T}y-y^{\mathsf T}x=0$，与各基向量的配对分别读出 $-y_i,x_i$，故型非退化。两个同维辛空间的辛基按次序对应，线性延拓后在所有基向量对上保持配对，由双线性便是等距同构。反向由线性同构保持维数即得。
