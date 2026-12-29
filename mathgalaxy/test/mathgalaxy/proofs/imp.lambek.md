# 由右正合与自由模坐标归纳证明有限生成右理想判据
`imp.lambek` · 推出 · strong 边 · 根 `../`

`prop.tensor-right-exact` 张量函子右正合 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.tor` 挠积 + `def.flat-module` 平坦模 + `def.free-module` 自由模 + `thm.mod-enough-projectives` 足够多投射对象 → `thm.lambek` 只需有限生成理想

**从有限生成理想到任意理想。** 记 $T=(-)\otimes_R M$。由 `prop.tensor-unit`，$T(R)\cong M$，其中 $r\otimes m$ 对应 $rm$。因此乘法映射 $I\otimes_R M\to M$ 单射，当且仅当含入诱导的 $T(I)\to T(R)$ 单射。平坦性蕴含 $T$ 保持所有右理想的含入。反之，设有限生成右理想的含入经 $T$ 后均为单射。若 $I$ 为任意右

> 续见 proofs/imp.lambek.2.md
