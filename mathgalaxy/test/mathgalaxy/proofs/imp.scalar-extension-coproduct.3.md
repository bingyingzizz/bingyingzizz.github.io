# 由交换环的推出得到代数余积，再验证基变换公式
`imp.scalar-extension-coproduct` · 推出 · strong 边 · 根 `../`

`prop.ring-tensor-coproduct` 交换环的纤维余积是张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.algebra-over-ring` 环上的代数 → `prop.scalar-extension-coproduct` 纤维余积与基变换

基变换的正向映射为 $t\otimes m\mapsto(1\otimes t)\otimes m$，反向为 $(s\otimes t)\otimes m\mapsto t\otimes sm$。前者满足 $R$-平衡，后者先对 $s,t$ 双线性且平衡，因为 $t\otimes rsm=rt\otimes sm$；随后关于 $S$ 平衡，因为将 $s$ 乘 $u\in S$ 与将 $m$ 换成 $um$ 给出同一个像。两个复合在纯张量上恒等，利用 $(s\otimes t)\otimes m=(1\otimes t)\otimes sm$ 即可核对。两式均与 $T$ 在 $t$ 上的乘法交换，也与任一 $S$-模

> 续见 proofs/imp.scalar-extension-coproduct.4.md
