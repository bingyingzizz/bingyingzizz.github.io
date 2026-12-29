# 消去幂等元并对指数归纳
`imp.group-hom-laws` · 推出 · strong 边 · 根 `../`

`def.group-hom` 群同态 + `prop.group-basic` 群的基本性质 + `def.group-power` 群的整数幂 + `thm.induction` 归纳原理与递推定义 + `prop.bijection-inverse` 双射与双侧逆 → `prop.group-hom-laws` 群同态保单位元、逆元和整数幂

由 $f(e_G)^2=f(e_G)e_H$ 及消去律得 $f(e_G)=e_H$。由 $f(x)f(x^{-1})=f(x^{-1})f(x)=e_H$ 及逆元唯一性得保逆。零次幂的结论已证。若对 $m\ge0$ 成立，则 $f(x^{m+1})=f(x^m)f(x)=f(x)^{m+1}$。归纳即得非负整数情形，对 $x^{-1}$ 用此式及保逆便得负整数情形。

对另一个群同态 $g:H\to K$，两次使用保乘法条件得到 $g(f(xy))=g(f(x))g(f(y))$。若 $f$ 是双射，其逆映射也是双射。写 $u=f(x),v=f(y)$，则 $f^{-1}(uv)=f^{-1}(f(xy))=xy=f^{-1}(u)f^{-1}(v)$。
