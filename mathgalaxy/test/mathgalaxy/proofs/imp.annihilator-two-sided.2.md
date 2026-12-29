# 分别验证左乘和右乘
`imp.annihilator-two-sided` · 推出 · strong 边 · 根 `../`

`def.representation-annihilator` 模与表示的零化子 + `def.ideal` 理想 + `def.module-constructions` 模的直积、直和与标量限制 + `def.direct-sum-representation` 表示的直和 → `prop.annihilator-two-sided` 零化子是双边理想

若 $a,b$ 零化所有向量，$r\in A$，则对任意 $v$，
$$(a-b)v=0,\qquad (ra)v=r(av)=0,\qquad (ar)v=a(rv)=0.$$
因而零化子是双边理想。左模的直和取逐坐标的模作用，表示的直和取逐分量的表示作用。若 $a$ 零化每个分量，则它零化每个有限支撑的元组。反过来，对只在第 $i$ 个位置放入任意 $v_i$ 的元组应用 $a$，便知 $av_i=0$。空直和是零模或零表示，零化子和空交都等于 $A$。

> 结论：$\operatorname{Ann}_A(V)$ 是作用映射的核，也是双边理想。它为零恰好等价于作用映射单射，且 $\operatorname{Ann}_A(\bigoplus_iV_i)=\bigcap_i\operatorname{Ann}_A(V_i)$。
