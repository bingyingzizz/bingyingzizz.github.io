# 用紧探测提升到较细拓扑
`imp.cg-coreflective` · 推出 · strong 边 · 根 `../`

`def.k-topology` k-开、k-闭与 k-拓扑 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.preimage-operations` 原像保持并、交与补 + `def.adjoint` 伴随函子 → `prop.cg-coreflective` 紧生成空间是余反射子范畴

由 `prop.preimage-operations`，$k$-开集含空集和全空间，对任意并和有限交封闭，且包含原拓扑。每个紧 Hausdorff 空间到 $X$ 的连续映射按 $k$-拓扑的定义也连续到 $kX$，反向由 $kX\to X$ 连续。故两者探测相同，由 `prop.cg-equivalent-conditions` 得 $kX$ 紧生成且 $k(kX)=kX$。对连续映射 $u:X\to X^\prime$，复合探测仍是探测，故同一底集映射给出连续的 $ku:kX\to kX^\prime$，显然保恒等与复合。若 $Y$ 紧生成、$f:Y\to X$ 连续，则对每个紧探测 $g:S\to Y$，$fg:S\to kX$ 连续，所以 $f:Y\to kX$ 连续。底集上没有选择，后合 $kX\to X$ 就给出关于两变量自然的双射，即所述右伴随。
