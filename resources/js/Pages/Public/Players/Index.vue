<script setup>
import { computed, ref, watch } from 'vue';
import { Head, router } from '@inertiajs/vue3';
import { useI18n } from '@/Composables/useI18n';
import { useRoute } from '@/Support/ziggy';
import PublicLayout from '@/Layouts/PublicLayout.vue';
import PageHero from '@/Components/Site/PageHero.vue';
import PlayerCard from '@/Components/Site/PlayerCard.vue';
import Pagination from '@/Components/Data/Pagination.vue';
import SearchInput from '@/Components/Data/SearchInput.vue';
import CheckboxInput from '@/Components/Form/CheckboxInput.vue';
import SelectInput from '@/Components/Form/SelectInput.vue';
import EmptyState from '@/Components/Ui/EmptyState.vue';

const props = defineProps({
    players: { type: Object, required: true },
    filters: { type: Object, default: () => ({}) },
    positions: { type: Array, default: () => [] },
    categories: { type: Array, default: () => [] },
});

const { t } = useI18n();
const route = useRoute();

const search = ref(props.filters.search ?? '');
const position = ref(props.filters.position ?? null);
const category = ref([...(props.filters.category?.length ? props.filters.category : props.categories)]);
const allSelected = computed(() => category.value.length === props.categories.length);

function toggleCategory(value, checked) {
    const next = checked ? props.categories.filter((c) => c === value || category.value.includes(c)) : category.value.filter((c) => c !== value);

    // At least one category always stays selected.
    if (next.length) category.value = next;
}

function apply() {
    router.get(
        route('public.players.index'),
        { search: search.value || undefined, position: position.value || undefined, category: allSelected.value ? undefined : category.value },
        { preserveState: true, preserveScroll: true, replace: true },
    );
}

watch([search, position, category], apply);
</script>

<template>
    <Head :title="t('players.title')" />

    <PublicLayout>
        <PageHero :title="t('players.title')" :lead="t('players.lead')">
            <div class="grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6">
                <div class="grid grid-cols-2 gap-2 sm:flex sm:gap-5">
                    <div
                        v-for="value in categories"
                        :key="value"
                        class="flex min-h-11 items-center rounded-xl border border-border bg-surface px-3.5 sm:min-h-0 sm:border-0 sm:bg-transparent sm:px-0"
                    >
                        <CheckboxInput
                            class="w-full"
                            :model-value="category.includes(value)"
                            :label="t(`players.filters.categories.${value}`)"
                            @update:model-value="toggleCategory(value, $event)"
                        />
                    </div>
                </div>
                <div class="min-w-0 sm:max-w-xs sm:flex-1">
                    <SearchInput v-model="search" :placeholder="t('players.filters.search')" />
                </div>
                <div class="w-full sm:w-56">
                    <SelectInput
                        v-model="position"
                        :options="positions.map((value) => ({ value, label: t(`players.positions.${value}`) }))"
                        :placeholder="t('players.filters.position')"
                    />
                </div>
            </div>
        </PageHero>

        <div class="mx-auto max-w-7xl px-4 py-16 pb-24 sm:px-6 lg:px-8 lg:py-24 lg:pb-32">
            <div v-if="players.data.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <div
                    v-for="(player, i) in players.data"
                    :key="player.id"
                    v-reveal="(i % 4) * 70"
                >
                    <PlayerCard :player="player" />
                </div>
            </div>

            <EmptyState
                v-else
                icon="users"
                :title="t('common.no_results')"
                :description="search || position || !allSelected ? t('common.no_results_hint') : t('players.empty')"
            />

            <div v-if="players.data.length" class="mt-12">
                <Pagination :meta="players.meta" />
            </div>
        </div>
    </PublicLayout>
</template>
