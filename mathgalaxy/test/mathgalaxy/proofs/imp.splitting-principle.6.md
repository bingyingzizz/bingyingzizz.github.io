# 逐次射影化与拉回单射
`imp.splitting-principle` · 推出 · strong 边 · 根 `../`

`def.chern-class` 陈类 + `def.vector-bundle` 向量丛 + `thm.smooth-partition-unity` 光滑单位分解 → `thm.splitting-principle` 分裂原理

取从属于 $W_0,\ldots,W_n$ 的光滑单位分解，把 $L^*$ 在各 $W_j$ 上的纤维坐标乘以相应权函数并作零延拓，得到逐纤维单射的复线性映射 $L^*\to X\times\mathbb C^{n+1}$。取像直线得到光滑映射 $f:X\to\mathbb{CP}^N$，必要时补零坐标使 $N\ge1$，且 $L\cong f^*\mathcal O(1)$。限制 $H^2(\mathbb{CP}^N;\mathbb Z)\to H^2(\mathbb{CP}^1;\mathbb Z)$ 是同构，故归一化确定 $c_1(\mathcal O(1))$，自然性再确定 $c_1(L)$，次数限制确定其余各项。对一般的 $E$，拉回到 $\operatorname{Fl}(E)$ 后由 Whitney 公式确定 $\pi^*c(E)$，整系数拉回单射便确定 $c(E)$。
