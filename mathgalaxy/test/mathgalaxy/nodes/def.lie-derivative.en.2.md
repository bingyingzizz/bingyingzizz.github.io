# Lie derivative　`def.lie-derivative`
English entry · root `../`
[in graph](../#n=def.lie-derivative)　·　[Chinese page (authoritative)](./def.lie-derivative.md)

$$(\mathcal{L}_{X}T)_{p} := \left.\frac{\mathrm{d}}{\mathrm{d}t}\right|_{t=0}\bigl(\varphi_{t}^{\ast}T\bigr)_{p},$$

Here we use `def.tensor-pullback`. Fix $p$, then take sufficiently small times and shrink the neighborhood of initial points so that the local flow is defined in both time directions. By the composition formula in `thm.flow-local`, $\varphi_{-t}$ gives a local inverse near the image point. Thus vector fields are pulled back using $(\mathrm d\varphi_t)_p^{-1}$, and functions and differential forms use their usual pullbacks.

> continued in nodes/def.lie-derivative.en.3.md
