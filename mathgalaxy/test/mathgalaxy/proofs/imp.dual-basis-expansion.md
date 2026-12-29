# 比较泛函在原基上的取值
`imp.dual-basis-expansion` · 推出 · strong 边 · 根 `../`

`prop.basis-unique-expansion` 基的唯一表示判据 + `def.dual-basis` 对偶基 + `thm.dimension` 维数良定义 + `prop.linear-hom-operations` 线性映射的运算 → `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数

按对偶基的定义，第 $i$ 个泛函取第 $i$ 个坐标。基的唯一表示保证每个坐标泛函都有定义。把两个向量的展开逐项相加或数乘即可验证它线性。由 `prop.linear-hom-operations`，泛函的线性组合仍是线性泛函。对 $v=\sum_i c_iv_i$，等式右边在 $v$ 处的值是 $\sum_i\varphi(v_i)c_i=\varphi(v)$，所以这些泛函张成对偶空间。若 $\sum_i a_iv_i^{\ast}=0$，逐个代入 $v_j$ 得 $a_j=0$。故它们还线性无关，基向量个数就是 $n$，由 `thm.dimension` 得 $\dim V^{\ast}=n=\dim V$。

> 有限维空间的对偶基构成对偶空间的一组基。泛函的展开系数是它在原基上的值，故原空间与对偶空间同维。
