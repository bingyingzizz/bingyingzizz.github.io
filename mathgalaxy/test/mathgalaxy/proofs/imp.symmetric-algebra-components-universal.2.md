# 对称代数与对称多线性映射的万有性质
`imp.symmetric-algebra-components-universal` · 推出 · strong 边 · 根 `../`

`def.symmetric-algebra-module` 交换环上模的对称代数 + `def.symmetric-power-module` 交换环上模的对称幂 + `prop.tensor-algebra-universal` 张量代数的万有性质 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.quotient-module-universal` 商模的泛性质 + `prop.quotient-ring-universal` 商环的泛性质 → `prop.symmetric-algebra-components-universal` 对称代数的齐次分量与万有性质

固定 $k\ge1$。从一次情形开始，固定末变量，反复用模张量积的万有性质把多线性映射唯一转成张量幂上的模同态。它在每次迭代中对末变量线性，因为相应等式在生成张量上成立。置换不变性等价于消去 $D_k$，因为任意排列都可用相邻交换逐位排到指定次序。由商模的万有性质得到唯一分解，反向复合纯对称积显然给出置换不变的多线性映射。

> 续见 proofs/imp.symmetric-algebra-components-universal.3.md
