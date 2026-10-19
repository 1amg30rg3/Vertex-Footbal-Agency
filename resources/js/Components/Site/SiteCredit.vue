<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { usePage } from '@inertiajs/vue3';
import { useI18n } from '@/Composables/useI18n';
import { agencyLink } from '@/Support/agency';
import Icon from '@/Components/Ui/Icon.vue';

const page = usePage();
const { t } = useI18n();

const agency = computed(() => page.props.agency ?? {});
const href = computed(() => (agency.value.url ? agencyLink(agency.value, 'referral') : null));

const label = computed(() => {
    const [before, after = ''] = t('footer.credit.label').split(':name');

    return { before, after };
});

const root = ref(null);
const lit = ref(false);
let observer = null;

onMounted(() => {
    if (!root.value || typeof IntersectionObserver === 'undefined') return;

    observer = new IntersectionObserver(
        ([entry]) => {
            if (!entry.isIntersecting) return;

            lit.value = true;
            observer.disconnect();
        },
        { threshold: 0.9 },
    );

    observer.observe(root.value);
});

onBeforeUnmount(() => observer?.disconnect());

function track(event) {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();

    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
}
</script>

<template>
    <a
        v-if="href"
        ref="root"
        :href="href"
        target="_blank"
        rel="noopener noreferrer"
        class="credit"
        :data-lit="lit || undefined"
        @pointermove="track"
    >
        <span class="credit-frame">
            <span class="credit-orbit" aria-hidden="true" />
            <span class="credit-ring" aria-hidden="true" />

            <span class="credit-pill">
                <span class="credit-glow" aria-hidden="true" />

                <img
                    v-if="agency.badge"
                    :src="agency.badge"
                    alt=""
                    width="28"
                    height="28"
                    loading="lazy"
                    class="credit-logo"
                >

                <span class="credit-text">
                    {{ label.before }}<span class="credit-brand">{{ agency.name }}</span>{{ label.after }}<span class="credit-pitch">&nbsp;<span class="credit-dot" aria-hidden="true">·</span> {{ t('footer.credit.pitch') }}</span>
                </span>

                <span class="credit-sep" aria-hidden="true" />

                <span class="credit-cta sheen">
                    <span class="credit-cta-label">{{ t('footer.credit.cta') }}</span>
                    <span class="credit-arrow" aria-hidden="true">
                        <Icon name="arrowUpRight" :size="12" :stroke-width="2.4" />
                    </span>
                </span>
            </span>
        </span>

        <span class="sr-only">{{ t('common.new_tab') }}</span>
    </a>
</template>
