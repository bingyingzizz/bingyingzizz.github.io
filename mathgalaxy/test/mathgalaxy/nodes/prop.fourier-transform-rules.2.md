# Fourier 变换的运算规则　`prop.fourier-transform-rules`　·　续页（第 2 页）
[在星图里打开](../#n=prop.fourier-transform-rules)　·　第 1 页 [nodes/prop.fourier-transform-rules.md](./prop.fourier-transform-rules.md)

## 陈述（续）
设 $f\in\mathcal S(\mathbb R)$，$\hat f$ 取 `def.fourier-transform-schwartz` 的归一化 $\hat f(\xi)=\int f(x)e^{-2\pi ix\xi}dx$。则对一切 $\xi\in\mathbb R$：
1. （平移）对 $h\in\mathbb R$：$\widehat{f(\cdot+h)}(\xi)=e^{2\pi ih\xi}\hat f(\xi)$；
2. （调制）对 $h\in\mathbb R$：$\widehat{e^{-2\pi ih\,\cdot}f}(\xi)=\hat f(\xi+h)$；
3. （伸缩）对 $\delta>0$：$\widehat{f(\delta\,\cdot)}(\xi)=\delta^{-1}\hat f(\delta^{-1}\xi)$；
4. （求导）$\widehat{f'}(\xi)=2\pi i\xi\,\hat f(\xi)$；
5. （乘以坐标函数）$\hat f$ 可微，且 $\dfrac{d}{d\xi}\hat f(\xi)=\widehat{-2\pi i\,xf}(\xi)$，其中 $-2\pi i\,xf$ 指函数 $x\mapsto-2\pi ixf(x)$。

> 续见 [nodes/prop.fourier-transform-rules.3.md](./prop.fourier-transform-rules.3.md)
