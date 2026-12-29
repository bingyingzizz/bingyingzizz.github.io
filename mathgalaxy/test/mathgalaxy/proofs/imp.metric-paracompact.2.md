# 按尺度构造离散开集族，再用递增闭集截去后续各层
`imp.metric-paracompact` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `def.discrete-family` 离散族 + `thm.wellordering` 良序定理 + `def.paracompact` 仿紧空间 → `thm.metric-paracompact` Stone 定理

**从可数层局部有限到局部有限。** 这里仍在度量空间中，前面得到的每层都是离散族，因而局部有限。令 $A_n$ 为前 $n$ 层成员的并，$F_0=\emptyset$，并令

$$F_n=\{x:d(x,X\setminus A_n)\ge r_n\},\qquad d(x,\emptyset)=+\infty.$$

> 续见 proofs/imp.metric-paracompact.3.md
