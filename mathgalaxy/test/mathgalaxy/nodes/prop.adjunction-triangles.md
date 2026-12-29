# 单位、余单位与三角等式　`prop.adjunction-triangles`
单位、余单位与三角等式
layer 11 · 命题 · 伴随与反射 · 范畴论
[在星图里打开](../#n=prop.adjunction-triangles)　·　[节点索引](../index.md)

所属主题 · [单位与余单位](./def.adjunction-unit.md)

给定 $F:\mathcal C\to\mathcal D$ 和 $G:\mathcal D\to\mathcal C$。伴随双射 $\Phi$ 与满足
$$\varepsilon_{FX}F(\eta_X)=1_{FX},\qquad G(\varepsilon_Y)\eta_{GY}=1_{GY}$$
的自然变换对 $\eta:1_{\mathcal C}\implies GF$、$\varepsilon:FG\implies1_{\mathcal D}$ 一一对应。具体地，对 $f:FX\to Y$ 和 $g:X\to GY$ 有
$$\Phi(f)=G(f)\eta_X,\qquad\Phi^{-1}(g)=\varepsilon_YF(g).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.adjunction-triangles.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.adjunction-triangles.4.md)

refs: Stacks Project, Categories, §4.24, Adjoint functors, https://stacks.math.columbia.edu/tag/0036

引用：`prop.adjunction-triangles`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
