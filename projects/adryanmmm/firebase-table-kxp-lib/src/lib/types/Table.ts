import {
    CollectionReference,
    DocumentReference,
    QueryDocumentSnapshot
} from '@angular/fire/compat/firestore';
import {PipeTransform} from '@angular/core';
import firebase from 'firebase/compat';
import WhereFilterOp = firebase.firestore.WhereFilterOp;
import {OrderByDirection} from 'firebase/firestore';

export interface TableData {
    displayedColumns: Column[];
    filterableOptions?: FilterableOption[];
    collectionRef: CollectionReference<unknown>;
    collection: string;
    name: string;
    totalRef?: {ref: DocumentReference<unknown>; field: string}[];
    download: boolean;
    pagination: boolean;
    isNotClickable?: boolean;
    url?: string;
    sortBy?: {field: string; order: OrderByDirection};
    conditions?: {
        operator: WhereFilterOp;
        firestoreProperty: string;
        dashProperty: string | string[];
    }[];
    filterFn?: (item: any) => boolean;
    color?: {bg: string; text: string};
    actionButton?: {
        label: string;
        routerLink: string;
        icon?: string;
        colorClass?: string;
        method?: (row: any, event?: any) => any;
        condition?: (row?: any) => boolean;
    };
    tabs?: Tab;
}

export interface Tab {
    method: (tab: any, event?: any) => any;
    tabsData: TabData[];
}

export interface TabData {
    label: string;
    counter?: number;
    counterClass?: string;
}

export interface Column {
    property: string;
    title?: string;
    charLimit?: number;
    pipe?: PipeTransform;
    iconClass?: {
        text?: string;
        class?: string;
        condition?: (row: any) => any;
        buttonMethod?: (row: any, event?: any) => any;
    }[];
    isSortable?: boolean;
    isFilterable?: boolean;
    isFilterableByDate?: boolean;
    hasLink?: boolean | string;
    hasDownload?: boolean | string;
    relation?: {
        collection: string;
        property: string;
        newProperty: string;
    };
    queryLength?: {
        collection: string;
        property: string;
        operator: WhereFilterOp;
        value: string;
    };
    image?: Image;
    method?: (row: any, event?: any) => any;
    filterPredicates?: string[];
    calculateValue?: (row: any) => any;
    arrayField?: string;
}

export interface Image {
    class: string;
    path?: string;
    url?: boolean;
    default?: string;
}

export interface FilterableOption {
    title: string;
    items: {
        property: string;
        value: string | boolean;
        label: string;
    }[];
}

export interface Pagination {
    batchSize: number;
    collection: string;
    doc?: {
        firstDoc: QueryDocumentSnapshot<any> | null;
        lastDoc: QueryDocumentSnapshot<any> | null;
    };
    navigation: 'reload' | 'forward' | 'backward';
    arrange: Arrange;
    conditions?: Condition[];
    filterFn?: (item: any) => boolean;
    size?: number;
    clientPageIndex?: number;
}

export interface Condition {
    operator: WhereFilterOp;
    firestoreProperty: string;
    dashProperty: string | string[];
}

export interface Arrange {
    filters: {
        arrange:
            | 'ascending'
            | 'descending'
            | 'filter'
            | 'filterByDate'
            | 'equals'
            | '';
        filter?: {property: string; filtering: string} | null;
        dateFilter?: {
            initial: Date;
            final: Date;
        };
    }[];
    sortBy: {field: string; order: OrderByDirection};
    elementId?: {property: string; value: string};
}


