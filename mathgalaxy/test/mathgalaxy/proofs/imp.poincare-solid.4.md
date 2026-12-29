# 用光滑扭转公式证明保紧性，再由伴随构造迹
`imp.poincare-solid` · 推出 · strong 边 · 根 `../`

`thm.smooth-duality` 光滑映射的对偶复形 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 → `thm.poincare-solid` 固态 Serre 对偶

**迹和对偶。** 光滑对偶公式给出 $f^!R\simeq\omega_{X/R}[d]$。将伴随余单位 $f_!f^!R\to R$ 沿此同构传递即得迹。对 $C\to f^!R$ 先用 $f_!$ 再与余单位复合正是伴随对应，故在导出 Hom 复形上得到
$$\operatorname{RHom}_{\mathcal O_X}(C,\omega_{X/R})[d]\simeq\operatorname{RHom}_R(f_!C,R).$$
若取 $X$ 上的内部 Hom 后作通常推前，再与基底上内部 Hom 比较，则应用 `prop.solid-shriek-laws` 的投影公式即可得到同一对应：用任意 

> 续见 proofs/imp.poincare-solid.5.md
