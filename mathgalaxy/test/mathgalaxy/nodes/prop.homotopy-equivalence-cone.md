# 同伦等价的锥判据　`prop.homotopy-equivalence-cone`
上链映射为同伦等价当且仅当其映射锥可缩
layer 26 · 命题 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=prop.homotopy-equivalence-cone)　·　[节点索引](../index.md)

所属主题 · [同伦范畴](./def.homotopy-category.md)

设 $f:K\to L$ 是加法范畴中的上链映射。则 $f$ 是同伦等价，当且仅当映射锥 $M(f)$ 可缩。

特别地，每个恒等映射的锥 $M(1_K)$ 都可缩，收缩同伦可取分块公式 $(k,l)\mapsto(l,0)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.homotopy-equivalence-cone.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.homotopy-equivalence-cone.5.md)

refs: C. A. Weibel, An Introduction to Homological Algebra, §1.5, p. 20（恒等映射的锥；一般判据的证明由本站给出）

## 说明
这里不要求有界性，也不要求底范畴有核或余核。换成拟同构时，对应的条件是锥零调，见 `prop.quasi-iso-cone-acyclic`。

引用：`prop.homotopy-equivalence-cone`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
