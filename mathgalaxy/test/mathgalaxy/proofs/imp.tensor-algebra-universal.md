# 逐次张量积的万有性质
`imp.tensor-algebra-universal` · 推出 · strong 边 · 根 `../`

`def.tensor-algebra-module` 模的张量代数 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-associativity` 双模张量积的结合律 + `def.algebra-over-ring` 环上的代数 → `prop.tensor-algebra-universal` 张量代数的万有性质

零次分量取结构映射 $R\to A$，一次分量取 $f$。因 $A$ 的乘法结合且 $R$-双线性，乘积 $f(m_1)\cdots f(m_n)$ 逐变量 $R$-线性。递归应用张量积万有性质，固定最后一个变量先得到前 $n-1$ 次张量幂上的线性映射，这些延拓随末变量可加且 $R$-线性：相应等式在前 $n-1$ 个变量给出的纯张量上成立，而纯张量生成该张量幂。故所得二元映射对两个变量均为 $R$-线性的，再应用张量积万有性质，得到唯一线性映射 $M^{\otimes_R n}\to A$。各次映射拼成直和上的线性映射。拼接纯张量对应 $A$ 中乘积；由双线性和纯张量生成，乘法相容，零次取单位。任何延拓须在

> 续见 proofs/imp.tensor-algebra-universal.2.md
