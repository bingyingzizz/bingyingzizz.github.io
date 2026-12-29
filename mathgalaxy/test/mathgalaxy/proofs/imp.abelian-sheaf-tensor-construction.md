# 同一族双加性映射给出两侧的泛性质
`imp.abelian-sheaf-tensor-construction` · 推出 · strong 边 · 根 `../`

`def.tensor-abelian-sheaf` 阿贝尔层的张量积 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.internal-hom-representation` 内 Hom 的等化子构造与自由源公式 → `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造

由阿贝尔层化的伴随，从所得层到阿贝尔层 $P$ 的同态，恰对应从逐对象张量所得阿贝尔群预层到 $P$ 的预层同态。由平衡张量积的泛性质，逐对象的同态对应于双加性映射，因为加性已保证整数倍相容。限制映射的相容性可在纯张量上检验，因而得到的正是与限制相容的双加性映射族 $M(U)\times N(U)\to P(U)$。这族映射等价于对两个变量分别可加的层映射 $M\times N\to P$。按内 Hom 的等化子构造将第二变量转置，第二变量

> 续见 proofs/imp.abelian-sheaf-tensor-construction.2.md
