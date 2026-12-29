# 由指数映射在原点的微分
`imp.normal-coord` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 → `lem.normal-coord-euclidean` 法坐标的欧氏性

**法坐标的存在。** 由测地线的局部存在唯一性与初值的光滑依赖性，可取 $a>0$ 及零向量的邻域 $U\subset T_pS$，使 $\gamma_u(s)$ 在 $u\in U$、$|s|\le a$ 时有定义并光滑依赖于时间和初速度。若 $v\in aU$，则 $s\mapsto\gamma_{v/a}(as)$ 是初速度为 $v$ 的测地线，在 $[0,1]$ 上有定义。因此 $\exp_p(v)=\gamma_{v/a}(a)$ 在零向量附近光滑。固定任意 $w\in T_pS$，对充分小的 $|t|$，重标度与唯一性给出 $\exp_p(tw)=\gamma_w(t)$。在零点求导得 $(\mathrm d\exp_p)_0w=\dot\gamma_w(0)=w$。在局部坐标中应用逆函数定理，指数映射把零向量的某邻域微分同胚地映到 $p$ 的邻域。用切空间的一组标准正交基

> 续见 proofs/imp.normal-coord.2.md
