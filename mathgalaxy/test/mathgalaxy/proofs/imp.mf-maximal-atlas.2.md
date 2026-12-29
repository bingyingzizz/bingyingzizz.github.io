# 借覆盖逐点比较新增图卡，证明极大延拓唯一
`imp.mf-maximal-atlas` · 推出 · strong 边 · 根 `../`

`def.manifold-chart` 图卡 → `prop.maximal-atlas` 极大图册

右边两个因子：$\varphi\circ\psi^{-1} : \psi(U\cap V\cap W)\to\varphi(U\cap V\cap W)$ 光滑（$\psi$ 与 $\varphi$ 相容），$\theta\circ\varphi^{-1} : \varphi(U\cap V\cap W)\to\theta(U\cap V\cap W)$ 光滑（$\theta$ 与 $\varphi$ 相容），故复合光滑。$p \in V\cap W$ 任意，这样的开集覆盖 $\psi(V\cap W)$，所以 $\theta\circ\psi^{-1}$ 在 $\psi(V\cap W)$ 上处处光滑（对 $\psi\circ\theta^{-1}$ 同理）。这是借助 $\mathcal{A}$ 覆盖 $M$ 的**局部**组合，不是任意三张卡之间无条件的传递。

**关于 1 与 3（包含、覆盖，故是图册）。** $(V,\psi) \in \mathcal{A}$ 时它与 $\mathcal{A}$ 中每张卡相容（$\mathcal{A}$ 本身相容），故 $\mathcal{A} \subseteq \mathcal{A}^{+}$；

$\mathcal{A}^{+}$ 覆盖 $M$ 因为它含覆盖的 $\mathcal{A}$。

由上面的相容性它是图册。

> 续见 proofs/imp.mf-maximal-atlas.3.md
