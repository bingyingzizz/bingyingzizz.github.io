# 投影归纳给出子模的基，再对包含映射取 Smith 标准形
`imp.pid-submodule-adapted-basis` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `thm.smith-normal-form` Smith 标准形 → `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基

将这些基元作为列组成 $n\times m$ 矩阵 $A$。由 `thm.smith-normal-form`，存在可逆 $P,Q$ 使 $PAQ$ 为对角形，非零对角元满足整除链。因 $A:R^m\to R^n$ 单射，$PAQ$ 单射，故每列都必须有非零对角元（否则标准基元落入核），即 $\ell=m$。令 $y_i=P^{-1}e_i$。因 $Q$ 可逆，$P(L)=\operatorname{im}(PAQ)=\bigoplus_{i=1}^m Ra_i e_i$，从而 $L=\bigoplus_{i=1}^m Ra_i y_i$。$a_i\ne0$ 且 $R$ 整环，故给出的生成元是基。$L=0$ 时取空基即可。
