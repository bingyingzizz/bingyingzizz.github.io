# 按元素描述到任意层的余锥
`imp.sheafification-slice-colimit` · 推出 · strong 边 · 根 `../`

`def.associated-sheaf` 关联层 + `thm.sheafification` 层化 + `def.limit` 极限/余极限 + `prop.associated-sheaf-sections` 关联层表示截面 + `def.natural-transformation` 自然变换 → `prop.sheafification-slice-colimit` 层化是切片上的余极限

给定层 $F$，由 `prop.associated-sheaf-sections` 的自然双射，余锥的每条腿 $X^\sharp\to F$ 对应一个 $a_{X,t}\in F(X)$。各腿相容正是 $F(u)a_{Y,s}=a_{X,T(u)s}$。因此给出余锥等价于给出预层自然变换 $T\to F$，即 $t\mapsto a_{X,t}$。由层化伴随，这又等价于给出层态射 $T^\#\to F$。对应关于 $F$ 自然，故 $T^\#$ 表示这些余锥。
