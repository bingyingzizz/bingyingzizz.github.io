# 把分式的滤过余极限与有限极限交换
`imp.localization-functor-exact-filtered` · 推出 · strong 边 · 根 `../`

`prop.localization-hom-colim` 局部化的 Hom 是滤过余极限 + `prop.filtered-exact` 滤过余极限正合 + `prop.representable-preserves-limits` 可表函子保所有极限 → `prop.localization-functor-exact` 右分式局部化保有限极限

记 $L=\varprojlim_i D_i$，固定局部化中的对象 $X$。由分式的余极限公式，指标范畴 $J_X^{\mathrm{op}}$ 只依赖于 $X$，且滤过。记 $H(X,Y)$ 为局部化中的态射集，则
$$\begin{aligned}
H(X,QL)&\cong\varinjlim_{w:X'\to X}\operatorname{Hom}(X',L)\\
&\cong\varinjlim_w\varprojlim_i\operatorname{Hom}(X',D_i)\\
&\cong\varprojlim_i\varinjlim_w\operatorname{Hom}(X',D_i)\\
&\cong\varprojlim_i H(X,QD_i).
\end{aligned}$$
第二步用可表函子保极限，第三步用集合中滤过余极限保有限极限。复合把分式送到它与各投影的复合，所以恰好给出每个锥的唯一分解。反范畴中应用同一论证得到余极限结论。
